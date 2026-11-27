class SmsService {
  async sendSMS(
    phoneNumber: string,
    message: string
  ): Promise<void> {
    console.log(
      `SMS sent to ${phoneNumber}: ${message}`
    );

    /**
     * Twilio Integration Later
     */
  }
}

export default new SmsService();