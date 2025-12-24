import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop()
  name?: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  password?: string;

  @Prop({ default: null })
  avatar?: string;

  @Prop({ default: null })
  refreshToken?: string;

  @Prop({ enum: ['user', 'admin'], default: 'user' })
  role: string;

  @Prop({ enum: ['credentials', 'google', 'facebook', 'github'], default: 'credentials' })
  provider: string;

  @Prop({ default: null })
  firebaseUid?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
