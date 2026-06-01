import Image from 'next/image';
import { format } from 'date-fns';
import { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { TableCell, TableRow } from '@/components/ui/table';
import { CreateCategorySchema } from '@/app/admin/categories/create-category.schema';
import { CategoryWithProducts } from '@/app/admin/categories/categories.types';

export const CategoryTableRow = ({
  category,
  setCurrentCategory,
  setIsCreateCategoryModalOpen,
  deleteCategoryHandler,
}: {
  category: CategoryWithProducts;
  setCurrentCategory: (category: CreateCategorySchema | null) => void;
  setIsCreateCategoryModalOpen: (isOpen: boolean) => void;
  deleteCategoryHandler: (id: number) => Promise<void>;
}) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleEditClick = (category: CreateCategorySchema) => {
    setCurrentCategory({
      name: category.name,
      // @ts-ignore
      image: new File([], ''),
      intent: 'update',
      slug: category.slug,
    });
    setIsCreateCategoryModalOpen(true);
  };

  const handleDelete = async () => {
    await deleteCategoryHandler(category.id);
    setIsDeleteDialogOpen(false);
  };

  return (
    <>
      <TableRow>
        <TableCell className='sm:table-cell'>
          <Image
            alt='صورة التصنيف'
            className='aspect-square rounded-md object-cover'
            height='64'
            src={category.imageUrl}
            width='64'
          />
        </TableCell>
        <TableCell className='font-medium'>{category.name}</TableCell>
        <TableCell className='md:table-cell'>
          {format(new Date(category.created_at), 'dd/MM/yyyy')}
        </TableCell>
        <TableCell className='md:table-cell'>
          {category.products && category.products.length > 0 ? (
            <Dialog>
              <DialogTrigger>
                {category.products
                  .slice(0, 2)
                  .map(product => product.title)
                  .join(', ')}
              </DialogTrigger>
              <DialogContent dir='rtl'>
                <DialogTitle className='sr-only'>
                  قائمة منتجات التصنيف
                </DialogTitle>
                <h2 className='font-bold text-lg'>المنتجات</h2>
                <ScrollArea className='h-[400px] rounded-md p-4'>
                  {category.products.map(product => (
                    <Card key={product.id} className='cursor-pointer mb-2'>
                      <div className='grid grid-cols-[100px,1fr] items-center gap-4'>
                        <Image
                          alt='صورة المنتج'
                          className='aspect-square rounded-md object-cover'
                          height='100'
                          src={product.heroImage}
                          width='100'
                        />
                        <div className='flex flex-col space-y-1'>
                          <h3 className='font-medium leading-none'>
                            {product.title}
                          </h3>
                          <p className='text-sm text-muted-foreground'>
                            المتوفر: {product.maxQuantity} قطعة
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </ScrollArea>
              </DialogContent>
            </Dialog>
          ) : (
            'لا توجد منتجات'
          )}
        </TableCell>
        <TableCell>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button size='icon' variant='ghost'>
                <MoreHorizontal className='h-4 w-4' />
                <span className='sr-only'>فتح القائمة</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-[160px]'>
              <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() =>
                  handleEditClick({
                    ...category,
                    intent: 'update',
                  })
                }
              >
                تعديل
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsDeleteDialogOpen(true)}>
                حذف
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>

      <Dialog
        open={isDeleteDialogOpen}
        onOpenChange={() => setIsDeleteDialogOpen(!isDeleteDialogOpen)}
      >
        <DialogContent dir='rtl'>
          <DialogHeader>
            <DialogTitle>هل أنت متأكد؟</DialogTitle>
            <DialogDescription>
              لا يمكن التراجع عن هذا الإجراء. سيتم حذف هذا التصنيف نهائياً.
            </DialogDescription>
          </DialogHeader>
          <div className='flex justify-start gap-4'>
            <Button variant='destructive' onClick={handleDelete}>
              تأكيد الحذف
            </Button>
            <Button
              variant='outline'
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              إلغاء
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
