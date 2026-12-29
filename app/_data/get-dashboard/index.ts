import { db } from "@/app/_lib/prisma";
import { TransactionType } from "@prisma/client";
import { TotalExpensePerCategory, TransactionPercentagePerType } from "./types";
import { auth } from "@clerk/nextjs/server";

export const getDashboard = async (date: string) => {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const [year, month] = date.split("-").map(Number);
  const startDate = new Date(year, month - 1, 1); // primeiro dia do mês
  const endDate = new Date(year, month, 1); // primeiro dia do mês seguinte (exclusivo)

  const where = {
    userId,
    date: {
      gte: startDate,
      lt: endDate,
    },
  };

  const [
    depositsAggregate,
    investmentsAggregate,
    expensesAggregate,
    transactionsAggregate,
    expensesPerCategory,
    lastTransactions,
  ] = await Promise.all([
    db.transaction.aggregate({
      where: { ...where, type: "DEPOSIT" },
      _sum: { amount: true },
    }),
    db.transaction.aggregate({
      where: { ...where, type: "INVESTMENT" },
      _sum: { amount: true },
    }),
    db.transaction.aggregate({
      where: { ...where, type: "EXPENSE" },
      _sum: { amount: true },
    }),
    db.transaction.aggregate({
      where,
      _sum: { amount: true },
    }),
    db.transaction.groupBy({
      by: ["category"],
      where: {
        ...where,
        type: TransactionType.EXPENSE,
      },
      _sum: {
        amount: true,
      },
    }),
    db.transaction.findMany({
      where,
      orderBy: { date: "desc" },
      take: 10,
    }),
  ]);

  const depositsTotal = Number(depositsAggregate?._sum?.amount);
  const investmentsTotal = Number(investmentsAggregate?._sum?.amount);
  const expensesTotal = Number(expensesAggregate?._sum?.amount);
  const balance = depositsTotal - investmentsTotal - expensesTotal;

  const transactionsTotal = Number(transactionsAggregate._sum.amount);

  const typesPercentage: TransactionPercentagePerType = {
    [TransactionType.DEPOSIT]: Math.round(
      (Number(depositsTotal || 0) / Number(transactionsTotal || 1)) * 100,
    ),
    [TransactionType.EXPENSE]: Math.round(
      (Number(expensesTotal || 0) / Number(transactionsTotal || 1)) * 100,
    ),
    [TransactionType.INVESTMENT]: Math.round(
      (Number(investmentsTotal || 0) / Number(transactionsTotal || 1)) * 100,
    ),
  };

  const totalExpensePerCategory: TotalExpensePerCategory[] =
    expensesPerCategory.map((category) => ({
      category: category.category,
      totalAmount: Number(category._sum.amount),
      percentageOfTotal: Math.round(
        (Number(category._sum.amount) / Number(expensesTotal || 1)) * 100,
      ),
    }));

  return {
    balance,
    depositsTotal,
    investmentsTotal,
    expensesTotal,
    typesPercentage,
    totalExpensePerCategory,
    lastTransactions: JSON.parse(JSON.stringify(lastTransactions)),
  };
};
