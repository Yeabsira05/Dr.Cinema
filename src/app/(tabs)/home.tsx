import { HomeView } from '@/views/home/home-view/home-view';
import { Tabs } from 'expo-router';

export default function Tab() {
  return (
    <>
      {/* Hide the default "Home" header; HomeView draws its own "Today" title */}
      <Tabs.Screen options={{ headerShown: false }} />
      <HomeView />
    </>
  );
}
