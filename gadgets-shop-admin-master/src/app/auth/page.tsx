'use client';

import { authenticate } from '@/actions/auth';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email({ message: 'بريد إلكتروني غير صالح' }),
  password: z
    .string()
    .min(6, { message: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' }),
});

export default function Auth() {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const router = useRouter();

  const onSubmit = async ({ email, password }: z.infer<typeof loginSchema>) => {
    setIsAuthenticating(true);

    try {
      await authenticate(email, password);
      router.push('/admin');
    } catch (error) {
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className='flex h-svh items-center justify-center' dir='rtl'>
      <div className='mx-auto grid w-[380px] gap-6 p-8 rounded-xl border shadow-sm bg-background'>
        <div className='text-center'>
          <h1 className='text-2xl font-bold'>لوحة الإدارة</h1>
          <p className='text-muted-foreground text-sm mt-1'>تسجيل الدخول للمتابعة</p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='grid gap-4'>
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem className='grid gap-2'>
                  <FormLabel htmlFor='email'>البريد الإلكتروني</FormLabel>
                  <FormControl>
                    <Input
                      id='email'
                      type='email'
                      placeholder='admin@example.com'
                      {...field}
                      disabled={isAuthenticating}
                      className='text-right'
                      dir='ltr'
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem className='grid gap-2'>
                  <div className='flex items-center'>
                    <FormLabel htmlFor='password'>كلمة المرور</FormLabel>
                  </div>
                  <FormControl>
                    <Input
                      disabled={isAuthenticating}
                      id='password'
                      type='password'
                      {...field}
                      dir='ltr'
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              disabled={isAuthenticating}
              type='submit'
              className='w-full'
            >
              {isAuthenticating ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
