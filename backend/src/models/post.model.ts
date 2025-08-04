import { model, Schema } from "mongoose";

const postSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "content is required"],
    },
    author: {
      type: Schema.Types.ObjectId,
      required: [true, "author is required"],
      ref: "User",
    },
  },
  {
    timestamps: true,
    versionKey: "versionKey",
  }
);

const Post = model("Post", postSchema);

export default Post;
export { postSchema };
