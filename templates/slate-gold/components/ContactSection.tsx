import { Globe, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import type { ContactInfo, OptionalContactFieldType } from '../../../types/cv';

const OPTIONAL_CONTACT_ICON_SRC: Record<
  Exclude<OptionalContactFieldType, 'website'>,
  string
> = {
  facebook: '/assets/facebook.svg',
  linkedin: '/assets/linkedin.svg',
  github: '/assets/github.svg',
  zalo: '/assets/zalo.svg',
};

type ContactRow =
  | {
      id: string;
      kind: 'lucide';
      icon: LucideIcon;
      value: string;
    }
  | {
      id: string;
      kind: 'image';
      src: string;
      value: string;
    };

interface ContactSectionProps {
  contact: ContactInfo;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const mandatoryItems = (
    [
      { id: 'phone', kind: 'lucide', icon: Phone, value: contact.phone },
      { id: 'email', kind: 'lucide', icon: Mail, value: contact.email },
      { id: 'address', kind: 'lucide', icon: MapPin, value: contact.address },
    ] as const
  )
    .filter((item) => item.value.trim().length > 0)
    .map((item) => ({ ...item }));

  const optionalItems: ContactRow[] = contact.links
    .filter((item) => item.value.trim().length > 0)
    .map((item) => {
      if (item.type === 'website') {
        return {
          id: item.id,
          kind: 'lucide' as const,
          icon: Globe,
          value: item.value,
        };
      }

      return {
        id: item.id,
        kind: 'image' as const,
        src: OPTIONAL_CONTACT_ICON_SRC[item.type],
        value: item.value,
      };
    });

  const visibleItems = [...mandatoryItems, ...optionalItems];

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section className="slate-gold__sidebar-section">
      {visibleItems.map(({ id, ...item }) => (
        <div key={id} className="slate-gold__contact-item">
          {item.kind === 'lucide' ? (
            <item.icon
              className="slate-gold__contact-icon"
              strokeWidth={2}
              aria-hidden="true"
            />
          ) : (
            <img
              src={item.src}
              alt=""
              className="slate-gold__contact-icon-img"
            />
          )}
          <span>{item.value}</span>
        </div>
      ))}
    </section>
  );
}
