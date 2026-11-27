"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
class BaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        return this.model.create(data);
    }
    async findById(id) {
        return this.model.findById(id);
    }
    async findOne(filter) {
        return this.model.findOne(filter);
    }
    async findAll() {
        return this.model.find();
    }
    async update(id, data) {
        return this.model.findByIdAndUpdate(id, data, { new: true });
    }
    async delete(id) {
        return this.model.findByIdAndDelete(id);
    }
}
exports.BaseRepository = BaseRepository;
