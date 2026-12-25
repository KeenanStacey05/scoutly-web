import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PlayerSchema = new Schema({
  title:  { type: String, required: true },
  description:  String ,
  deadline: Date,
  done: Boolean,
  priority: {type: String, enum: ["Low","Medium","High"], required: true },
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},

});

const dateValidator = (date) => {
  return date > new Date();
}
PlayerSchema.path("deadline").validate(dateValidator);


export default mongoose.model('Player', PlayerSchema);
