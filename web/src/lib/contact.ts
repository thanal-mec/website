import type { ContactPerson } from '@/types/sanity';

export type ContactNumber = {
  key: string;
  name: string;
  phone: string;
  tel: string;
};

export function getContactNumbers(people?: ContactPerson[] | null): ContactNumber[] {
  return (people ?? []).flatMap((person, index) => {
    const name = person.name?.trim() ?? '';
    const phone = person.phone?.trim() ?? '';
    if (!name && !phone) return [];
    return [
      {
        key: person._key || `contact-${index}`,
        name,
        phone,
        tel: phone.replace(/[^\d+]/g, ''),
      },
    ];
  });
}
