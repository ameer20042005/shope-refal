'use client';

import { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  Star,
  Smartphone,
  Zap,
  ShoppingCart,
  Gift,
  LayoutDashboard,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface MotionWrapperProps {
  children: ReactNode;
  delay?: number;
}

const MotionWrapper = ({ children, delay = 0 }: MotionWrapperProps) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

const features = [
  {
    icon: Smartphone,
    title: 'واجهة سهلة الاستخدام',
    description: 'تصميم بديهي للتصفح والتسوق بكل سهولة.',
  },
  {
    icon: Zap,
    title: 'بحث فائق السرعة',
    description: 'ابحث عن المنتج المثالي في ثوانٍ بمحرك بحث قوي.',
  },
  {
    icon: ShoppingCart,
    title: 'الدفع عند الاستلام',
    description: 'تسوّق بثقة - ادفع عند استلام طلبك.',
  },
  {
    icon: Gift,
    title: 'عروض حصرية',
    description: 'احصل على تخفيضات وعروض خاصة حصرية.',
  },
];

const testimonials = [
  {
    name: 'أحمد محمد',
    comment: 'تطبيق رائع غيّر طريقة تسوقي للإلكترونيات. سهل جداً!',
  },
  {
    name: 'سارة علي',
    comment: 'العروض الحصرية لا تُقاوم، وفّرت الكثير من المال.',
  },
];

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);
  const [rotate, setRotate] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 12;
    const rotateY = (x - centerX) / 12;

    setRotate({ rotateX, rotateY });
  };

  return (
    <div className='min-h-screen' dir='rtl'>
      <header className='container mx-auto px-4 py-6 flex justify-between items-center'>
        <h1 className='text-2xl font-bold'>متجر الإلكترونيات</h1>
        <Link href='/auth'>
          <Button variant='outline' size='sm' className='gap-2'>
            <LayoutDashboard className='h-4 w-4' />
            لوحة الإدارة
          </Button>
        </Link>
      </header>

      <main className='container mx-auto px-4 py-12'>
        {/* Hero */}
        <section className='mb-24'>
          <div className='flex flex-col justify-between md:flex-row items-center'>
            <div className='md:w-1/2 mb-8 md:mb-0'>
              <MotionWrapper>
                <h2 className='text-4xl md:text-6xl font-bold mb-4'>
                  اكتشف أحدث الإلكترونيات
                </h2>
              </MotionWrapper>
              <MotionWrapper delay={0.2}>
                <p className='text-xl mb-6 text-muted-foreground'>
                  تسوّق أحدث التقنيات مباشرة من هاتفك مع تطبيقنا المبتكر.
                </p>
              </MotionWrapper>
              <MotionWrapper delay={0.4}>
                <Button size='lg' className='bg-[#1BC464] hover:bg-[#17a855] text-white gap-2'>
                  حمّل التطبيق الآن <ChevronLeft className='h-4 w-4' />
                </Button>
              </MotionWrapper>
            </div>

            <div className='w-1/3'>
              <motion.div
                className='relative'
                style={{ perspective: 1000 }}
                animate={{
                  rotateX: isHovered ? rotate.rotateX : 0,
                  rotateY: isHovered ? rotate.rotateY : 0,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                onMouseMove={handleMouseMove}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <Image
                  width={1331}
                  height={888}
                  src='/app-pics.png'
                  alt='صورة التطبيق'
                  className='rounded-3xl object-cover shadow-2xl mx-auto h-[500px] w-[250px]'
                />
                <Badge className='absolute top-4 left-4 bg-[#1bc464] text-white'>
                  إصدار جديد
                </Badge>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className='mb-24'>
          <h3 className='text-3xl font-bold mb-8 text-center'>مميزات التطبيق</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {features.map((feature, index) => (
              <MotionWrapper key={index} delay={index * 0.1}>
                <Card className='hover:shadow-lg transition-shadow'>
                  <CardContent className='p-6 flex flex-col items-center text-center'>
                    <feature.icon className='h-12 w-12 text-[#1BC464] mb-4' />
                    <h4 className='text-lg font-semibold mb-2'>
                      {feature.title}
                    </h4>
                    <p className='text-muted-foreground text-sm'>{feature.description}</p>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className='mb-24'>
          <Card className='bg-[#1BC464]'>
            <CardContent className='p-8 text-center'>
              <h3 className='text-3xl font-bold mb-4 text-white'>
                حمّل التطبيق اليوم
              </h3>
              <p className='text-xl mb-6 text-white/90'>
                جرّب مستقبل التسوق الإلكتروني بين يديك.
              </p>
              <div className='flex flex-wrap justify-center gap-4'>
                <Button
                  size='lg'
                  className='bg-white text-gray-800 hover:bg-gray-100 gap-2 font-semibold'
                >
                  <Image
                    src='/apple.jpeg'
                    alt='App Store'
                    className='h-5 w-5 object-contain'
                    height={20}
                    width={20}
                  />
                  App Store
                </Button>
                <Button
                  size='lg'
                  className='bg-white text-gray-800 hover:bg-gray-100 gap-2 font-semibold'
                >
                  <Image
                    src='/google-play.png'
                    alt='Google Play'
                    className='h-5 w-5 object-contain'
                    height={20}
                    width={20}
                  />
                  Google Play
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Testimonials */}
        <section className='mb-24'>
          <h3 className='text-3xl font-bold mb-8 text-center'>
            ماذا يقول عملاؤنا
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {testimonials.map((testimonial, index) => (
              <MotionWrapper key={index} delay={index * 0.1}>
                <Card>
                  <CardContent className='p-6'>
                    <div className='flex items-center mb-4 gap-3'>
                      <div className='w-12 h-12 rounded-full bg-[#1BC464] flex items-center justify-center text-white text-lg font-bold shrink-0'>
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <h4 className='font-semibold'>{testimonial.name}</h4>
                        <div className='flex text-[#1BC464]'>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className='h-4 w-4 fill-current' />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className='italic text-muted-foreground'>
                      &quot;{testimonial.comment}&quot;
                    </p>
                  </CardContent>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className='text-center'>
          <h3 className='text-3xl font-bold mb-4'>
            هل أنت مستعد لتغيير تجربة تسوقك؟
          </h3>
          <p className='text-xl text-muted-foreground mb-8'>
            حمّل التطبيق الآن واحصل على خصم 20% على أول طلب!
          </p>
          <Button size='lg' className='bg-[#1BC464] hover:bg-[#17a855] text-white gap-2'>
            ابدأ الآن <ChevronLeft className='h-4 w-4' />
          </Button>
        </section>
      </main>

      <footer className='bg-[#1BC464] text-white mt-16 py-4'>
        <div className='container mx-auto px-4 flex justify-between items-center'>
          <p className='font-semibold'>متجر الإلكترونيات &copy; 2024</p>
          <Link href='/auth'>
            <Button variant='ghost' size='sm' className='text-white hover:bg-white/20 gap-1'>
              <LayoutDashboard className='h-4 w-4' />
              دخول الإدارة
            </Button>
          </Link>
        </div>
      </footer>
    </div>
  );
}
