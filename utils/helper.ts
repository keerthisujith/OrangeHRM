export class Helper {

  static getLoginDetails(): { username: string; password: string } {
    const username = process.env.APP_USERNAME;
    const password = process.env.APP_PASSWORD;

    if (!username || !password) {
      throw new Error('APP_USERNAME and APP_PASSWORD must be configured in .env');
    }

    return { username, password };
  }
}