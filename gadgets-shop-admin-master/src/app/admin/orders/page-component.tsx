'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import Image from 'next/image';

import { Button } from '@/components/ui/button';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { OrdersWithProducts } from '@/app/admin/orders/types';
import { updateOrderStatus } from '@/actions/orders';

const statusOptions = [
  { value: 'Pending', label: 'قيد الانتظار' },
  { value: 'Shipped', label: 'تم الشحن' },
  { value: 'InTransit', label: 'في الطريق' },
  { value: 'Completed', label: 'مكتمل' },
];

const statusLabels: { [key: string]: string } = {
  Pending: 'قيد الانتظار',
  Shipped: 'تم الشحن',
  InTransit: 'في الطريق',
  Completed: 'مكتمل',
};

type Props = {
  ordersWithProducts: OrdersWithProducts;
};

type OrderedProducts = {
  order_id: number;
  product: number & {
    category: number;
    created_at: string;
    heroImage: string;
    id: number;
    imagesUrl: string[];
    maxQuantity: number;
    price: number;
    slug: string;
    title: string;
  };
}[];

export default function PageComponent({ ordersWithProducts }: Props) {
  const [selectedProducts, setSelectedProducts] = useState<OrderedProducts>([]);

  const openProductsModal = (products: OrderedProducts) => () =>
    setSelectedProducts(products);

  const orderedProducts = ordersWithProducts.flatMap(order =>
    order.order_items.map(item => ({
      order_id: order.id,
      product: item.product,
    }))
  );

  const handleStatusChange = async (orderId: number, status: string) => {
    await updateOrderStatus(orderId, status);
  };

  return (
    <div className='container mx-auto p-6' dir='rtl'>
      <h1 className='text-2xl font-bold mb-6'>إدارة الطلبات</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className='text-right'>الرقم</TableHead>
            <TableHead className='text-right'>تاريخ الإنشاء</TableHead>
            <TableHead className='text-right'>الحالة</TableHead>
            <TableHead className='text-right'>الوصف</TableHead>
            <TableHead className='text-right'>المستخدم</TableHead>
            <TableHead className='text-right'>الرمز</TableHead>
            <TableHead className='text-right'>الإجمالي</TableHead>
            <TableHead className='text-right'>المنتجات</TableHead>
            <TableHead className='text-right'>الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ordersWithProducts.map(order => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell>
                {format(new Date(order.created_at), 'dd/MM/yyyy')}
              </TableCell>
              <TableCell>
                <Select
                  onValueChange={value => handleStatusChange(order.id, value)}
                  defaultValue={order.status}
                >
                  <SelectTrigger className='w-[140px]'>
                    <SelectValue>{statusLabels[order.status] || order.status}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map(status => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>{order.description || 'لا يوجد وصف'}</TableCell>
              {/* @ts-ignore */}
              <TableCell>{order.user.email}</TableCell>
              <TableCell>{order.slug}</TableCell>
              <TableCell>{order.totalPrice.toFixed(2)} $</TableCell>
              <TableCell>
                {order.order_items.length} منتج
                {order.order_items.length > 1 ? '' : ''}
              </TableCell>
              <TableCell>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant='outline'
                      size='sm'
                      onClick={openProductsModal(
                        orderedProducts.filter(
                          item => item.order_id === order.id
                        )
                      )}
                    >
                      عرض المنتجات
                    </Button>
                  </DialogTrigger>
                  <DialogContent dir='rtl'>
                    <DialogHeader>
                      <DialogTitle>منتجات الطلب</DialogTitle>
                    </DialogHeader>

                    <div className='mt-4'>
                      {selectedProducts.map(({ product }, index) => (
                        <div
                          key={index}
                          className='mr-2 mb-2 flex items-center space-x-2 space-x-reverse'
                        >
                          <Image
                            className='w-16 h-16 object-cover rounded'
                            src={product.heroImage}
                            alt={product.title}
                            width={64}
                            height={64}
                          />
                          <div className='flex flex-col mr-3'>
                            <span className='font-semibold'>
                              {product.title}
                            </span>
                            <span className='text-gray-600'>
                              {product.price.toFixed(2)} $
                            </span>
                            <span className='text-sm text-gray-500'>
                              الكمية المتاحة: {product.maxQuantity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
