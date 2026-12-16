export type TabId = 'calendar' | 'surprises' | 'notes';

export type BentoSpan = '2x2' | '1x1' | '2x1' | '1x2' | '3x1';

export type CardPattern =
  | 'mint-stripes'
  | 'forest-stars'
  | 'wine-snow'
  | 'kraft-paper'
  | 'wine-stripes';

export type CharmType =
  | 'gingerbread'
  | 'gift'
  | 'santa-hat'
  | 'candy-cane'
  | 'ornament'
  | 'star'
  | 'holly'
  | 'cocoa';

export type CouponTheme = 'mint' | 'kraft' | 'wine';

export type CouponType = 'experience' | 'treat' | 'date' | 'note' | 'gift';

export interface AdventDay {
  day: number;
  /** Formato ISO YYYY-MM-DD para validar cuándo se puede abrir */
  date: string;
  /** Título que aparece dentro del modal al abrir el día */
  title: string;
  /** Mensaje cálido o dedicatoria de ese día */
  message: string;
  /** Categoría superior del boleto vintage (ej. "Cita especial", "Antojo") */
  couponCategory: string;
  /** Línea destacada en serif rojo dentro del boleto */
  couponTitle: string;
  /** Subtítulo en script debajo del título del boleto */
  couponSubtitle: string;
  /** Texto vertical en el talón derecho del boleto */
  couponStub: string;
  couponType: CouponType;
  couponTheme: CouponTheme;
  /** Geometría en el grid Bento de 3 columnas */
  bentoSpan: BentoSpan;
  /** Patrón visual de papel de regalo */
  pattern: CardPattern;
  /** Ilustración decorativa opcional sobre la celda */
  charm?: CharmType;
  /** Ruta pública opcional de video (ej. "/videos/cine.mp4") */
  videoSrc?: string;
  /** Etiqueta breve opcional para el reproductor de video */
  videoCaption?: string;
  /** Ruta pública opcional de imagen/foto (ej. "/images/familia-dia4.jpg") */
  imageSrc?: string;
  /** Pie de foto breve opcional */
  imageCaption?: string;
  /** Marca temporal de Fase 1 antes de llenar los 24 regalos reales */
  isPlaceholder?: boolean;
}
