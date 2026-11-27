class AuditService {
  async log(
    action: string,
    userId: string
  ) {
    console.log(
      `[AUDIT] ${action} by ${userId}`
    );
  }
}

export default new AuditService();