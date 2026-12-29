"use client";

import {
  useState,
} from "react";

import {
  Button,
} from "@/components/ui/button";

import {
  Input,
} from "@/components/ui/input";

import {
  Textarea,
} from "@/components/ui/textarea";

import {
  Plus,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  ActivityType,
} from "../types/lead-activity.type";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";

interface Props {
  onCreate: (
    activity: {
      type: ActivityType;
      title: string;
      description: string;
    }
  ) => void;
}

export function CreateActivityDialog({
  onCreate,
}: Props) {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [type, setType] =
  useState<ActivityType>(
    "CALL"
  );

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  return (
    <>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Log Activity
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Create Activity
          </DialogTitle>
          <DialogDescription>Record the next customer touchpoint so the team can follow the lead journey.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Select
  value={type}
  onValueChange={(value) =>
    setType(
      value as ActivityType
    )
  }
>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="CALL">
                Call
              </SelectItem>

              <SelectItem value="EMAIL">
                Email
              </SelectItem>

              <SelectItem value="WHATSAPP">
                WhatsApp
              </SelectItem>

              <SelectItem value="MEETING">
                Meeting
              </SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
          />

          <Textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
          />

          <Button className="h-11 w-full" disabled={!title.trim()} onClick={() => setConfirmOpen(true)}>
            Save Activity
          </Button>
        </div>
      </DialogContent>
    </Dialog>
    <ConfirmationAlertDialog
      open={confirmOpen}
      onOpenChange={setConfirmOpen}
      title="Save this activity?"
      description={`Add “${title.trim()}” to the lead activity timeline as a ${type.toLowerCase()} touchpoint.`}
      confirmLabel="Save activity"
      onConfirm={() => {
        onCreate({ type, title: title.trim(), description: description.trim() });
        setOpen(false);
        setTitle("");
        setDescription("");
      }}
    />
    </>
  );
}
