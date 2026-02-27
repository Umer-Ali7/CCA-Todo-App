import { useState, useEffect } from "react";
import { Person, PersonFormData } from "@/lib/types";
import { peopleApi } from "@/lib/api";
import toast from "react-hot-toast";

export function usePeople() {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPeople = async () => {
    setLoading(true);
    try {
      const data = await peopleApi.getAll();
      setPeople(data);
      setError(null);
    } catch {
      setError("Failed to fetch people");
      toast.error("Failed to fetch people");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const createPerson = async (data: PersonFormData) => {
    try {
      const person = await peopleApi.create(data);
      setPeople(prev => [...prev, person]);
      toast.success("Person added!");
      return person;
    } catch {
      toast.error("Failed to add person");
    }
  };

  const updatePerson = async (id: number, data: Partial<PersonFormData>) => {
    try {
      const updated = await peopleApi.update(id, data);
      setPeople(prev => prev.map(p => p.id === id ? updated : p));
      toast.success("Person updated!");
      return updated;
    } catch {
      toast.error("Failed to update person");
    }
  };

  const deletePerson = async (id: number) => {
    try {
      await peopleApi.delete(id);
      setPeople(prev => prev.filter(p => p.id !== id));
      toast.success("Person deleted!");
    } catch {
      toast.error("Failed to delete person");
    }
  };

  return {
    people,
    loading,
    error,
    fetchPeople,
    createPerson,
    updatePerson,
    deletePerson,
  };
}