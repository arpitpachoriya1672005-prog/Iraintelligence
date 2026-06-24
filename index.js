import { AppRegistry } from 'react-native';
import { RootRouter } from './src/ui/navigation/RootRouter';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => RootRouter);
