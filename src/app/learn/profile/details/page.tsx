import { Trash, Upload } from "lucide-react";
import { LearnShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { Avatar, Button, Field, Input, Textarea } from "@/components/ui";

export default function ProfileDetailsPage() {
  return (
    <>
      <LearnShell active={null} title="My Profile" variant="app">
        <div className="max-w-[900px]">
          <h1 className="text-[19px] font-semibold text-body">My Profile</h1>

          <form className="mt-5 rounded-card border border-line bg-white p-7 shadow-card-sm">
            <div className="flex flex-wrap items-center gap-5 border-b border-line pb-6">
              <Avatar name="Atharsh B" size={68} />
              <div className="min-w-0">
                <div className="text-[15px] font-semibold text-body">Atharsh B</div>
                <div className="mt-0.5 text-[13px] text-muted">
                  atharshbodke@gmail.com
                </div>
              </div>

              <div className="ml-auto flex flex-wrap items-center gap-3">
                <Button type="button" variant="outline" size="sm">
                  <Upload size={15} strokeWidth={2} />
                  Upload Picture
                </Button>
                <Button type="button" variant="danger" size="sm">
                  <Trash size={15} strokeWidth={2} />
                  Delete
                </Button>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Name">
                <Input name="name" defaultValue="Atharsh B" />
              </Field>

              <Field label="Email">
                <Input
                  name="email"
                  type="email"
                  defaultValue="atharshbodke@gmail.com"
                />
              </Field>

              <Field label="Contact No">
                <Input name="contact" defaultValue="0123 456 789" />
              </Field>

              <Field label="Birthdate">
                <Input name="birthdate" defaultValue="23/11/1994" />
              </Field>

              <Field label="Address" className="sm:col-span-2">
                <Textarea
                  name="address"
                  rows={3}
                  defaultValue="16 Foregate Street, A-3 Block Norway Streets Norton, NG20 4AU, United Kingdom"
                />
              </Field>
            </div>

            <div className="mt-7 flex justify-end border-t border-line pt-6">
              <Button type="submit" size="lg">
                Update Details
              </Button>
            </div>
          </form>
        </div>
      </LearnShell>

      <FlowBar />
    </>
  );
}
