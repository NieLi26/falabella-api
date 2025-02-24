import axios from 'axios';
import crypto from 'crypto';

class FalabellaApi {
  private baseUrl: string;
  private userId: string;
  private apiKey: string;
  private version: string;

  constructor(userId: string, apiKey: string, version: string = '1.0') {
    this.baseUrl = 'https://sellercenter-api.falabella.com/';
    this.userId = userId;
    this.apiKey = apiKey;
    this.version = version;
  }

  private generateSignature(params: Record<string, string>): string {
    // Sort parameters by name
    const sortedParams = Object.keys(params).sort().map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`).join('&');
    
    // Compute signature
    return crypto.createHmac('sha256', this.apiKey).update(sortedParams).digest('hex');
  }

  private getTimestamp(): string {
    return new Date().toISOString();
  }

  public async executeFalabellaAction(format: string = 'JSON', action: string = 'GetSellerByUser'): Promise<any> {
    const timestamp = this.getTimestamp();

    const params: Record<string, string> = {
      Action: action,
      Format: format,
      Timestamp: timestamp,
      UserID: this.userId,
      Version: this.version
    };

    params['Signature'] = this.generateSignature(params);

    const url = `${this.baseUrl}`;

    try {
      const response = await axios.get(url, { params });
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Error fetching data: ${error.message}`);
      } else {
        throw new Error('Error fetching data');
      }
    }
  }
}

export default FalabellaApi;
