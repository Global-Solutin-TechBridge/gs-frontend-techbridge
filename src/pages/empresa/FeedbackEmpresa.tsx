import  { useEffect, useState, type JSX } from "react";
import { feedbackService } from "../../api/feedbackService";
import type { Feedback } from "../../types/Feedback";
import { useAuth } from "../../context/authContext";

export default function FeedbackEmpresa(): JSX.Element {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const all = await feedbackService.getAll();
        const mine = user ? all.filter(f => f.idContratante === user.id) : [];
        setFeedbacks(mine);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (!user) return <div className="container mx-auto p-6">Faça login como empresa.</div>;
  if (loading) return <div className="container mx-auto p-6">Carregando...</div>;

  return (
    <section className="container mx-auto py-10">
      <h1 className="text-2xl font-semibold mb-6">Feedbacks dos Estagiários</h1>
      <div className="grid gap-4">
        {feedbacks.length === 0 && <p>Nenhum feedback.</p>}
        {feedbacks.map(f => (
          <div key={f.id} className="bg-white dark:bg-[#0b0b1a] p-4 rounded shadow">
            <div className="flex justify-between">
              <strong>Nota: {f.nota}/5</strong>
              <small className="text-xs">{new Date(f.dataAvaliacao).toLocaleDateString()}</small>
            </div>
            <p className="mt-2">{f.comentario}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
