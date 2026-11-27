class FileService {
  async upload(file: any) {
    return {
      success: true,
      fileName:
        file.originalname,
    };
  }
}

export default new FileService();