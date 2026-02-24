import { APIResponse, Page } from '@playwright/test';
import { test } from '@pages/testExtender';

export default class APIClient {
  _token: string = '';
  apiUrl: string;
  dataIds = new Map();
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
      throw new Error('BASE_URL environment variable is not set');
    }
    this.apiUrl = baseUrl;
  }

  /* GET Requests */

  async getLoginPage() {
    await test.step(`Send 'GET /login' request`, async () => {
      if (!this._token) {
        const resp = await this.page.request.get(`${this.apiUrl}/login`, {
          failOnStatusCode: true,
          headers: this.apiHeaders()
        });

        // more to be done here
        return await resp.text();
      }
    });
  }
  async getProductsList() {
    return await test.step(`Send 'GET /api/productsList' request`, async () => {
      const response = await this.page.request.get(`${this.apiUrl}/api/productsList`, {
        headers: this.apiHeaders(),
        failOnStatusCode: true
      });
      return response;
    });
  }
  /* POST Requests */
  async postProductsList(data: object) {
    return await test.step(`Send 'POST /api/productsList' request`, async () => {
      const response = await this.page.request.post(`${this.apiUrl}/api/productsList`, {
        headers: this.apiHeaders({
          'Content-Type': 'application/x-www-form-urlencoded'
        }),
        data: this.convertJsonToFormData(data),
        failOnStatusCode: false
      });
      return response;
    });
  }

  /* DELETE Requests */

  /* Methods */

  async parseResponse(response: APIResponse, key?: string): Promise<unknown> {
    const json: unknown = await response.json();
    if (key && typeof json === 'object' && json !== null && Object.prototype.hasOwnProperty.call(json, key)) {
      return (json as Record<string, unknown>)[key];
    }
    return json;
  }

  apiHeaders(additionalHeaders = { 'Content-Type': 'application/json' }) {
    return {
      ...additionalHeaders,
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
      'accept-encoding': 'gzip, deflate, br',
      'accept-language': 'en-US',
      Connection: 'keep-alive',
      referer: this.apiUrl + '/'
    };
  }
  convertJsonToFormData(data: object): { [key: string]: string } {
    const formPayload = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])) as {
      [key: string]: string;
    };
    return formPayload;
  }
}
