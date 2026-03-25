"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { Person, PersonFormData } from "@/lib/types";
import { avatarColors, randomAvatarColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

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

const EMOJI_GROUPS = [
  {
    label: "😊 Faces",
    emojis: ["😊","😎","🤓","🤩","😄","🥳","🤗","😇","🥸","🧐","😏","😅","🤠","🥰","😍"],
  },
  {
    label: "👩‍💼 Roles",
    emojis: ["👩‍💼","👨‍💼","👩‍💻","👨‍💻","👩‍🎨","👨‍🎨","👩‍🔬","👨‍🔬","👩‍🏫","👨‍🏫","👩‍🍳","👨‍🍳","👩‍⚕️","👨‍⚕️","👩‍🎤"],
  },
  {
    label: "🦸 Characters",
    emojis: ["🧙","🦸","🦹","🧑‍🚀","🕵️","🤖","👾","🧝","🧜","🧚","🎅","🧑‍🎄","🦷","🎭","🃏"],
  },
  {
    label: "🦊 Animals",
    emojis: ["🦊","🐱","🐶","🦁","🐸","🦄","🐧","🦉","🐼","🐯","🦋","🐝","🦅","🐙","🦈"],
  },
  {
    label: "⭐ Cool",
    emojis: ["⭐","🌟","💎","🔥","⚡","🌈","🌙","☀️","🎯","💡","🚀","🏆","👑","💫","🎪"],
  },
];

export default function PersonModal({
  isOpen, onClose, onSave, person
}: PersonModalProps) {
  const [form, setForm]       = useState<PersonFormData>({
    name: "", email: "", avatar_color: randomAvatarColor(), avatar_emoji: undefined
  });
  const [loading, setLoading] = useState(false);
  const [activeGroup, setActiveGroup] = useState(0);

  useEffect(() => {
    if (person) {
      setForm({
        name:         person.name,
        email:        person.email,
        avatar_color: person.avatar_color,
        avatar_emoji: person.avatar_emoji,
      });
    } else {
      setForm({ name: "", email: "", avatar_color: randomAvatarColor(), avatar_emoji: undefined });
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

  const clearEmoji = () => setForm(p => ({ ...p, avatar_emoji: undefined }));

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
            emoji={form.avatar_emoji}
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

        {/* Emoji Picker */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className={labelClass + " mb-0"}>Profile Emoji</label>
            {form.avatar_emoji && (
              <button
                onClick={clearEmoji}
                className="text-xs text-slate-400 hover:text-red-500 transition-colors"
              >
                ✕ Clear
              </button>
            )}
          </div>

          {/* Group Tabs */}
          <div className="flex gap-1 mb-2 overflow-x-auto pb-1 scrollbar-hide">
            {EMOJI_GROUPS.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveGroup(i)}
                className={cn(
                  "flex-shrink-0 px-2.5 py-1 text-xs rounded-lg transition-colors whitespace-nowrap",
                  activeGroup === i
                    ? "bg-primary-500 text-white"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                )}
              >
                {g.label}
              </button>
            ))}
          </div>

          {/* Emoji Grid */}
          <div className="grid grid-cols-8 gap-1">
            {EMOJI_GROUPS[activeGroup].emojis.map(emoji => (
              <button
                key={emoji}
                onClick={() => setForm(p => ({ ...p, avatar_emoji: emoji }))}
                className={cn(
                  "w-8 h-8 text-lg rounded-lg transition-all hover:scale-110 flex items-center justify-center",
                  form.avatar_emoji === emoji
                    ? "ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/30"
                    : "hover:bg-slate-100 dark:hover:bg-slate-700"
                )}
                title={emoji}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Avatar Color Picker */}
        <div>
          <label className={labelClass}>Background Color</label>
          <div className="flex items-center gap-2 flex-wrap">
            {avatarColors.map(color => (
              <button
                key={color}
                onClick={() => setForm(p => ({ ...p, avatar_color: color }))}
                className="w-7 h-7 rounded-full transition-transform hover:scale-110 focus:outline-none flex items-center justify-center"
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
