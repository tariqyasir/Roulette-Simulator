import FavouriteDataSchema from "../db/FavouriteData.model";

export const updateFavouriteData = async (
  favouriteData: any,
  favouriteOwnerId: string
) => {
  const existData = await FavouriteDataSchema.findOne({
    where: { userId: favouriteOwnerId },
  });
  if (existData !== null) {
    await FavouriteDataSchema.update(
      { favouriteData: favouriteData },
      {
        where: {
          userId: favouriteOwnerId,
        },
      }
    );
  } else {
    await FavouriteDataSchema.create({
      userId: favouriteOwnerId,
      favouriteData: favouriteData,
    });
  }
};

export const getFavouriteData = async (favouriteOwnerId: string) => {
  const existData = await FavouriteDataSchema.findOne({
    where: { userId: favouriteOwnerId },
  });
  console.log(existData);
  return [];
  // if (existData !== null) {
  //   return existData.
  // }
};
