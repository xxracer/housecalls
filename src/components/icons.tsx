import {
  LucideProps,
  TestTube2,
  Scale,
  Droplets,
  Stethoscope,
  MonitorSmartphone,
  Home,
  CheckCircle2,
  Syringe,
  Sparkles,
  type LucideIcon
} from 'lucide-react';

export const icons = {
  TestTube2,
  Scale,
  Droplets,
  Stethoscope,
  MonitorSmartphone,
  Home,
  CheckCircle2,
  Syringe,
  Sparkles,
};

interface IconProps extends LucideProps {
  name: keyof typeof icons;
}

export const Icon = ({ name, ...props }: IconProps) => {
  const LucideIcon = icons[name] as LucideIcon;
  return <LucideIcon {...props} />;
};
