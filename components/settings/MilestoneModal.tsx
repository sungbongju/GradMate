"use client";

import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { msLabels, msOptions } from "@/lib/constants";
import type { Milestones, MilestoneStatus } from "@/lib/types";

interface MilestoneModalProps {
  open: boolean;
  onClose: () => void;
  milestones: Milestones;
  onUpdate: (key: keyof Milestones, value: MilestoneStatus) => void;
}

const milestoneKeys: (keyof Milestones)[] = [
  "qualExam",
  "proposal",
  "defense",
  "presentation",
];

export function MilestoneModal({
  open,
  onClose,
  milestones,
  onUpdate,
}: MilestoneModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="마일스톤 편집">
      <div className="flex flex-col gap-3">
        {milestoneKeys.map((key) => (
          <Select
            key={key}
            label={msLabels[key]}
            value={milestones[key]}
            onChange={(e) =>
              onUpdate(key, e.target.value as MilestoneStatus)
            }
          >
            {msOptions.map((opt) => (
              <option key={opt.v} value={opt.v}>
                {opt.l}
              </option>
            ))}
          </Select>
        ))}
      </div>
    </Modal>
  );
}
