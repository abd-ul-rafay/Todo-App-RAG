import { InferType } from "yup";

import profileSchema from "@/lib/schemas/profile";

type ProfileData = InferType<typeof profileSchema>;

export default ProfileData;
