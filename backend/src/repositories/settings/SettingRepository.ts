import Setting from "../../models/settings/Setting";

class SettingRepository {
  async create(data: any) {
    return Setting.create(data);
  }

  async findAll() {
    return Setting.find();
  }

  async findByKey(key: string) {
    return Setting.findOne({ key });
  }

  async update(id: string, data: any) {
    return Setting.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async delete(id: string) {
    return Setting.findByIdAndDelete(id);
  }
}

export default new SettingRepository();