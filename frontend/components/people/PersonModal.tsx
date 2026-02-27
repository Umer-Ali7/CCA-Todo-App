"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { Person, PersonFormData } from "@/lib/types";
import { avatarColors, randomAvatarColor } from "@/lib/utils";

interface PersonModalProps {
  isOpen:  boolean;
  onClose: () => void;
  onSave:  (data: PersonFormData) => Promise<void>;
  person?: Person | null;
}

const inputClass = `
  w-full px-3 py-2 text-sm rounded-xl border
  bg-white dark:bg-slate-700/50
  border-slate-200 dark:border-dark-border
  text-slate-700 dark:text-slate-200
  placeholder:text-slate-400
  focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
  transition-all duration-200
`;

const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5";

export default function PersonModal({
  isOpen, onClose, onSave, person
}: PersonModalProps) {
  const [form, setForm]       = useState<PersonFormData>({
    name: "", email: "", avatar_color: randomAvatarColor()
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (person) {
      setForm({
        name:         person.name,
        email:        person.email,
        avatar_color: person.avatar_color,
      });
    } else {
      setForm({ name: "", email: "", avatar_color: randomAvatarColor() });
    }
  }, [person, isOpen]);

  const handleSave = async () => {
    if (!form.name.trim() || !form.email.trim()) return;
    setLoading(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={person ? "Edit Person" : "Add New Person"}
      size="sm"
    >
      <div className="space-y-4">

        {/* Avatar Preview */}
        <div className="flex items-center justify-center py-2">
          <Avatar
            name={form.name || "?"}
            color={form.avatar_color}
            size="lg"
          />
        </div>

        {/* Name */}
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email *</label>
          <input
            type="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            className={inputClass}
          />
        </div>

        {/* Avatar Color Picker */}
        <div>
          <label className={labelClass}>Avatar Color</label>
          <div className="flex items-center gap-2 flex-wrap">
            {avatarColors.map(color => (
              <button
                key={color}
                onClick={() => setForm(p => ({ ...p, avatar_color: color }))}
                className="w-7 h-7 rounded-full transition-transform hover:scale-110 focus:outline-none"
                style={{ backgroundColor: color }}
              >
                {form.avatar_color === color && (
                  <span className="text-white text-xs font-bold">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-dark-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            loading={loading}
            onClick={handleSave}
            disabled={!form.name.trim() || !form.email.trim()}
          >
            {person ? "Save Changes" : "Add Person"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}