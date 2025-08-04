import { model, Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "username is a required feild"],
    },
    email: {
      type: String,
      required: [true, "email is a required feild"],
      unique: true,
      index: true,
    },
    bio: {
      type: String,
    },
    password: {
      type: String,
      required: [true, "password is a required feild"],
    },
  },
  {
    timestamps: true,
    methods: {
      comparePassword: async function (password) {
        return await bcrypt.compare(password, this.password);
      },
      generateAuthToken: function () {
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) throw new Error("invalid JWT Salt");

        return jwt.sign({ _id: this._id, username: this.username }, JWT_SECRET, {
          algorithm: "HS512",
          expiresIn: "1d",
        });
      },
    },
  }
);

// hash password before saving user object in database
userSchema.pre("save", async function (next) {
  // if password is changed then hash it
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }

  next();
});

const User = model("User", userSchema);

export default User;
export { userSchema };
