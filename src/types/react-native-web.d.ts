import 'react-native';

declare module 'react-native' {
  interface ViewProps {
    dataSet?: Record<string, string | number | boolean | undefined>;
  }

  interface PressableProps {
    dataSet?: Record<string, string | number | boolean | undefined>;
  }
}
