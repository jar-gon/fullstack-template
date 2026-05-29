import { Schema, SchemaOptions } from 'mongoose';

export const GlobalSchema: SchemaOptions = {
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: function (_doc, ret: Record<string, unknown>) {
      delete ret._id;
      return ret;
    },
  },
  toObject: { virtuals: true },
};

export function globalTimePlugin(schema: Schema) {
  schema.add({
    createdAt: { type: Date, select: false },
    updatedAt: { type: Date, select: false },
  });
}
