export class Helper {
  
  static getLoginDetails() {
    
      const username = process.env.APP_USERNAME ?? process.env.ADMIN_USERNAME;
      const password = process.env.APP_PASSWORD ?? process.env.ADMIN_PASSWORD;

      if (!username || !password) {
        throw new Error("APP_USERNAME and APP_PASSWORD must be configured in .env");
      }

      return { username, password };
  }
}