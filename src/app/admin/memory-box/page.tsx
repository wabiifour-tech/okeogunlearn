import { redirect } from "next/navigation";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveMemoryItemAction, deleteMemoryItemAction } from "@/app/actions/admin";
import { MemoryItemForm } from "@/components/memory-item-form";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Memory Box Management" };

export default async function AdminMemoryBoxPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/memory-box");
  const { edit } = await searchParams;

  const [subjects, items, editing] = await Promise.all([
    prisma.subject.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.memoryBoxItem.findMany({ orderBy: { createdAt: "desc" }, include: { subject: { select: { name: true } } } }),
    edit ? prisma.memoryBoxItem.findUnique({ where: { id: edit } }) : Promise.resolve(null),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Memory Box Management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage revision cards: concepts, definitions, formulas, worked examples, exam applications and quick-recall questions. Math renders with $…$ notation.
        </p>
      </div>

      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">{editing ? "Edit card" : "Add a card"}</h2>
        <div className="mt-4">
          <MemoryItemForm
            subjects={subjects.map((s) => ({ id: s.id, name: s.name }))}
            editing={editing
              ? {
                  id: editing.id,
                  subjectId: editing.subjectId,
                  category: editing.category,
                  title: editing.title,
                  content: editing.content,
                  example: editing.example,
                  examApplication: editing.examApplication,
                  recallQuestion: editing.recallQuestion,
                  recallAnswer: editing.recallAnswer,
                  tags: editing.tags,
                }
              : null}
          />
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-slate-500">{items.length} card{items.length === 1 ? "" : "s"} total</p>
        {items.map((item) => (
          <div key={item.id} className="card !p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {item.subject.name} · {item.category}
                </p>
                <p className="mt-1 font-semibold text-navy">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{item.content}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a href={`/admin/memory-box?edit=${item.id}`} className="btn-outline !px-3 !py-1.5 text-xs">Edit</a>
                <ActionForm action={deleteMemoryItemAction} hiddenFields={{ id: item.id }} submitLabel="Delete" submitClass="btn-outline !border-red-200 !px-3 !py-1.5 text-xs !text-red-600" confirmText="Delete this Memory Box card?" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
