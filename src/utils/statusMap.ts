export const projetoStatusLabel = (status: string) => {
  const map: Record<string, { label: string; color: string }> = {
    aberto: { label: "Aberto", color: "bg-green-100 text-green-800" },
    andamento: { label: "Em Andamento", color: "bg-yellow-100 text-yellow-800" },
    finalizado: { label: "Finalizado", color: "bg-gray-100 text-gray-800" }
  };
  return map[status.toLowerCase()] ?? { label: status, color: "bg-gray-100 text-gray-800" };
};
