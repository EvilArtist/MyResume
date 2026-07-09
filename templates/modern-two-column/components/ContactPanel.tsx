import { Globe, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import type { ContactInfo, OptionalContactFieldType } from '../../../types/cv';
import facebookIcon from '@/assets/facebook.svg';
import githubIcon from '@/assets/github.svg';
import linkedinIcon from '@/assets/linkedin.svg';
import zaloIcon from '@/assets/zalo.svg';

const OPTIONAL_CONTACT_ICON_SRC: Record<
  Exclude<OptionalContactFieldType, 'website'>,
  string
> = {
  facebook: facebookIcon,
  linkedin: linkedinIcon,
  github: githubIcon,
  zalo: zaloIcon,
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

interface ContactPanelProps {
  contact: ContactInfo;
}

export function ContactPanel({ contact }: ContactPanelProps) {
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
    <div className="bg-[var(--cv-accent)] px-6 py-5 text-white">
      {visibleItems.map((item, index) => (
        <div
          key={item.id}
          className={`flex items-start gap-3 py-3 ${
            index < visibleItems.length - 1 ? 'border-b border-white/20' : ''
          }`}
        >
          {item.kind === 'lucide' ? (
            <item.icon className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
          ) : (
            <img
              src={item.src}
              alt=""
              className="mt-0.5 h-4 w-4 shrink-0 brightness-0 invert"
            />
          )}
          <span className="text-xs leading-relaxed">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
