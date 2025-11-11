class EmailService {
  async sendWelcome(email) {
    console.log(`📧 Sending welcome email to ${email}`);
    return true;
  }
}
module.exports = EmailService;
