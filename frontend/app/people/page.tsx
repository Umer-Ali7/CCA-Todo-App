"use client";

import { useState } from "react";
import { Person, PersonFormData } from "@/lib/types";
import { usePeople } from "@/hooks/usePeople";
import PersonCard  from "@/components/people/PersonCard";
import PersonModal from "@/components/people/PersonModal";
import EmptyState  from "@/components/ui/EmptyState";
import Button      from "@/components/ui/Button";
import { HiPlus }  from "react-icons/hi";

export default function PeoplePage() {
  const [modalOpen,     setModalOpen]     = useState(false);
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);

  const { people, loading, createPerson, updatePerson, deletePerson } = usePeople();

  const handleSave = async (data: PersonFormData) => {
    if (editingPerson) {
      await updatePerson(editingPerson.id, data);
    } else {
      await createPerson(data);
    }
  };

  const handleEdit = (person: Person) => {
    setEditingPerson(person);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditingPerson(null);
    setModalOpen(true);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-36 rounded-2xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-dark-text">
          {people.length} people
        </p>
        <Button variant="primary" onClick={handleCreate}>
          <HiPlus className="w-4 h-4" />
          Add Person
        </Button>
      </div>

      {/* Grid */}
      {people.length === 0 ? (
        <EmptyState
          icon="👥"
          title="No people yet"
          description="Add team members to assign tasks"
          action={
            <Button variant="primary" onClick={handleCreate}>
              <HiPlus className="w-4 h-4" />
              Add Person
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {people.map(person => (
            <PersonCard
              key={person.id}
              person={person}
              onEdit={handleEdit}
              onDelete={deletePerson}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <PersonModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingPerson(null); }}
        onSave={handleSave}
        person={editingPerson}
      />
    </div>
  );
}