import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PlayerSchema = new Schema({
  name:  { type: String, required: true },
  position: { type: String, enum: ["Goalkeeper", "Defender", "Midfielder", "Forward"], required: true },
  club:  String ,
  age: { type: Number, required: true },
  rating: {type: Number, required: true },
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},

});

const ageValidator = (age) => {
  return age >= 15 && age < 45;
}
PlayerSchema.path("age").validate(ageValidator);

const ratingValidator = (rating) => {
  return rating >= 1 && rating <= 10;
}
PlayerSchema.path("rating").validate(ratingValidator);

export default mongoose.model('Player', PlayerSchema);
