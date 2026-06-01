import { Stack } from 'expo-router';
import { ToastProvider } from 'react-native-toast-notifications';
import AuthProvider from '../providers/auth-provider';
import QueryProvider from '../providers/query-provider';
import NotificationProvider from '../providers/notification-provider';

export default function RootLayout() {
  return (
    <ToastProvider>
      <AuthProvider>
        <QueryProvider>
          <NotificationProvider>
            <Stack>
              <Stack.Screen
                name='(shop)'
                options={{ headerShown: false, title: 'المتجر' }}
              />
              <Stack.Screen
                name='categories'
                options={{ headerShown: false, title: 'التصنيفات' }}
              />
              <Stack.Screen
                name='product'
                options={{ headerShown: false, title: 'المنتج' }}
              />
              <Stack.Screen
                name='cart'
                options={{
                  presentation: 'modal',
                  title: 'سلة التسوق',
                }}
              />
              <Stack.Screen name='auth' options={{ headerShown: false }} />
            </Stack>
          </NotificationProvider>
        </QueryProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
