import app from './src/app';
import { dbInitialization } from './src/models/index';

const PORT = process.env.PORT || 3000;

dbInitialization().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
