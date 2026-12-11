import { TabBarIcon } from '@/components/common/navigation/tab-bar-icon/tab-bar-icon';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'blue',
        // Large, bold, left-aligned titles to match Home's "Today" heading
        headerTitleAlign: 'left',
        headerTitleStyle: { fontSize: 28, fontWeight: '800' },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: (props) => <TabBarIcon iconFocused="home" {...props} />,
        }}
      />
      <Tabs.Screen
        name="cinemas"
        options={{
          title: 'Cinemas',
          tabBarIcon: (props) => (
            <TabBarIcon iconFocused="location" {...props} />
          ),
        }}
      />
      <Tabs.Screen
        name="upcoming"
        options={{
          title: 'Upcoming',
          tabBarIcon: (props) => (
            <TabBarIcon iconFocused="calendar" {...props} />
          ),
        }}
      />
      <Tabs.Screen
        name="watchlist"
        options={{
          title: 'Watchlist',
          tabBarIcon: (props) => <TabBarIcon iconFocused="heart" {...props} />,
        }}
      />
      <Tabs.Screen
        name="tonight"
        options={{
          title: 'Tonight',
          tabBarIcon: (props) => <TabBarIcon iconFocused="moon" {...props} />,
        }}
      />
    </Tabs>
  );
}
