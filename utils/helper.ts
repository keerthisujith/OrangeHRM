export class Helper {

  static getLoginDetails() {
    const username = process.env.APP_USERNAME;
    const password = process.env.APP_PASSWORD;

    return { username, password };
  }
}