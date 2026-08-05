/**
 * ============================================================
 * CODAFUTBOL
 * Person Repository
 * ============================================================
 */

import { supabase } from "@/lib/supabase";
import { UUID } from "@/types/common";
import { Person, PersonStatus } from "@/types/person";

export class PersonRepository {

  async findAll(): Promise<Person[]> {

    const { data, error } = await supabase
      .from("persons")
      .select("*")
      .order("full_name");

    if (error) throw error;

    return data as Person[];
  }

  async findById(
    id: UUID
  ): Promise<Person | null> {

    const { data, error } = await supabase
      .from("persons")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;

    return data as Person | null;
  }

  async findByDocument(
    document: string
  ): Promise<Person | null> {

    const { data, error } = await supabase
      .from("persons")
      .select("*")
      .eq("document_number", document)
      .maybeSingle();

    if (error) throw error;

    return data as Person | null;
  }

  async existsDocument(
    document: string
  ): Promise<boolean> {

    const { count, error } = await supabase
      .from("persons")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("document_number", document);

    if (error) throw error;

    return (count ?? 0) > 0;
  }

  async create(
    person: Partial<Person>
  ): Promise<Person> {

    const { data, error } = await supabase
      .from("persons")
      .insert(person)
      .select()
      .single();

    if (error) throw error;

    return data as Person;
  }

  async update(
    id: UUID,
    person: Partial<Person>
  ): Promise<Person> {

    const { data, error } = await supabase
      .from("persons")
      .update(person)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return data as Person;
  }

  async changeStatus(
    id: UUID,
    status: PersonStatus
  ): Promise<void> {

    const { error } = await supabase
      .from("persons")
      .update({
        status
      })
      .eq("id", id);

    if (error) throw error;
  }

  async count(): Promise<number> {

    const { count, error } = await supabase
      .from("persons")
      .select("*", {
        count: "exact",
        head: true
      });

    if (error) throw error;

    return count ?? 0;
  }

}