class ExportService {
  async exportJSON(data: any) {
    return JSON.stringify(
      data,
      null,
      2
    );
  }
}

export default new ExportService();