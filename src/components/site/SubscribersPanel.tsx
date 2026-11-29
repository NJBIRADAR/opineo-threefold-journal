import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ChevronLeft, ChevronRight, Pencil, Trash2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscriberDetailsSchema } from "@/lib/newsletter";
import { deleteSubscriber, listSubscribers, updateSubscriber } from "@/lib/subscribers.functions";

type Edit = { id: string; fullName: string; mobileNumber: string; email: string; status: "active" | "unsubscribed" };

export function SubscribersPanel() {
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<Edit | null>(null);
  const [removeId, setRemoveId] = useState<string | null>(null);
  const qc = useQueryClient();
  const list = useServerFn(listSubscribers);
  const update = useServerFn(updateSubscriber);
  const remove = useServerFn(deleteSubscriber);
  const query = useQuery({ queryKey: ["subscribers", page], queryFn: () => list({ data: { page } }) });
  const save = useMutation({
    mutationFn: (data: Edit) => update({ data }),
    onSuccess: () => { setEdit(null); void qc.invalidateQueries({ queryKey: ["subscribers"] }); toast.success("Subscriber saved"); },
    onError: (error) => toast.error(error.message),
  });
  const deletion = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => { setRemoveId(null); setPage(0); void qc.invalidateQueries({ queryKey: ["subscribers"] }); toast.success("Subscriber deleted"); },
    onError: () => toast.error("Unable to delete subscriber."),
  });
  return (
    <section className="mt-12" aria-label="Subscribers">
      <h2 className="font-serif text-2xl">Subscribers {query.data && <span className="text-muted-foreground">({query.data.total})</span>}</h2>
      {query.isPending ? <p className="mt-4 text-sm">Loading subscribers…</p> : query.isError ? (
        <Button className="mt-4" variant="outline" onClick={() => void query.refetch()}>Retry loading subscribers</Button>
      ) : !query.data.rows.length ? <p className="mt-4 text-sm text-muted-foreground">No subscribers yet.</p> : (
        <ul className="mt-4 divide-y rounded-md border bg-card">
          {query.data.rows.map((row) => (
            <li key={row.id} className="p-4">
              {edit?.id === row.id ? (
                <form className="grid gap-3" onSubmit={(event) => {
                  event.preventDefault();
                  const parsed = subscriberDetailsSchema.safeParse(edit);
                  if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Check the details."); return; }
                  save.mutate({ ...edit, ...parsed.data });
                }}>
                  <label className="grid gap-1 text-sm">Full Name<Input required maxLength={100} value={edit.fullName} onChange={(e) => setEdit({ ...edit, fullName: e.target.value })} /></label>
                  <label className="grid gap-1 text-sm">Mobile Number<Input required type="tel" maxLength={30} value={edit.mobileNumber} onChange={(e) => setEdit({ ...edit, mobileNumber: e.target.value })} /></label>
                  <label className="grid gap-1 text-sm">Email Address<Input required type="email" maxLength={254} value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} /></label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={edit.status === "active"} onChange={(e) => setEdit({ ...edit, status: e.target.checked ? "active" : "unsubscribed" })} />Active subscription</label>
                  <div className="flex gap-2"><Button type="submit" disabled={save.isPending}><Save />Save</Button><Button type="button" variant="outline" onClick={() => setEdit(null)}><X />Cancel</Button></div>
                </form>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0 break-words">
                    <p className="font-bold">{row.full_name}</p>
                    <p className="break-all text-sm text-muted-foreground">{row.email}</p>
                    <p className="text-sm text-muted-foreground">{row.mobile_number}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{row.status === "active" ? "Active" : "Unsubscribed"} · {new Date(row.created_at).toLocaleDateString("en-IN")}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => setEdit({ id: row.id, fullName: row.full_name, mobileNumber: row.mobile_number, email: row.email, status: row.status === "active" ? "active" : "unsubscribed" })}><Pencil />Edit</Button>
                    {removeId === row.id ? <><Button size="sm" variant="destructive" disabled={deletion.isPending} onClick={() => deletion.mutate(row.id)}>Confirm delete</Button><Button size="sm" variant="outline" onClick={() => setRemoveId(null)}>Cancel</Button></> : <Button size="sm" variant="outline" onClick={() => setRemoveId(row.id)}><Trash2 />Delete</Button>}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex items-center gap-3">
        <Button size="icon" variant="outline" aria-label="Previous subscriber page" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button>
        <span className="text-sm">Page {page + 1}</span>
        <Button size="icon" variant="outline" aria-label="Next subscriber page" disabled={!query.data || (page + 1) * 20 >= query.data.total} onClick={() => setPage(page + 1)}><ChevronRight /></Button>
      </div>
    </section>
  );
}