import Link from 'next/link';

export const Footer = () => (
  <footer className='bg-background h-16 flex items-center border-t' dir='rtl'>
    <div className='container flex items-center flex-wrap justify-between px-4 md:px-6'>
      <Link href='#' className='text-lg font-bold' prefetch={false}>
        متجر الإلكترونيات
      </Link>
      <nav className='flex items-center flex-wrap space-x-4 space-x-reverse text-sm'>
        <Link href='#' className='hover:underline' prefetch={false}>
          من نحن
        </Link>
        <Link href='#' className='hover:underline' prefetch={false}>
          تواصل معنا
        </Link>
        <Link href='#' className='hover:underline' prefetch={false}>
          سياسة الخصوصية
        </Link>
        <Link href='#' className='hover:underline' prefetch={false}>
          الشروط والأحكام
        </Link>
      </nav>
    </div>
  </footer>
);
