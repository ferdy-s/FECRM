export function canCreateInvoiceForDeal(
  role: string,
  assignedTo: string,
  userId: string,
) {
  return (
    role === "ADMIN" ||
    role === "FINANCE" ||
    (role === "SALES" && assignedTo === userId)
  );
}
