import { Model } from "mongoose";

export class BaseRepository<T> {
  constructor(private model: Model<any>) {}

  async create(data: Partial<T>) {
    return this.model.create(data);
  }

  async findById(id: string) {
    return this.model.findById(id);
  }

  async findOne(filter: Record<string, any>) {
    return this.model.findOne(filter);
  }

  async findAll() {
    return this.model.find();
  }

  async update(
    id: string,
    data: Partial<T>
  ) {
    return this.model.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async delete(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}