import { AspectRatio } from "../ui/aspect-ratio";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const ProductCard = ({ PRODUCT_CARD }) => {
  if (!PRODUCT_CARD) return null;

  return (
    <Card className="relative max-w-md overflow-hidden p-0">
      <CardHeader className="relative block p-0">
        <AspectRatio ratio={1.268115942} className="overflow-hidden">
          <img
            src={PRODUCT_CARD.photo}
            alt={PRODUCT_CARD.item_name || "Product"}
            className="block size-full object-cover object-center"
          />
        </AspectRatio>

        {PRODUCT_CARD.design_no && (
          <Badge className="absolute start-4 top-4 bg-blue-600 text-white">
            {PRODUCT_CARD.design_no}
          </Badge>
        )}

        {PRODUCT_CARD.purity_name && (
          <Badge className="absolute end-4 top-4 bg-yellow-500 text-black">
            {PRODUCT_CARD.purity_name}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="flex h-full flex-col gap-4">
        <CardTitle className="text-xl font-semibold">
          {PRODUCT_CARD.item_name}
        </CardTitle>

        <div className="mt-auto">
          <span className="text-lg font-semibold">
            {PRODUCT_CARD.total_amount}
          </span>
        </div>
      </CardContent>

      <CardFooter className="pb-6">
        <CardAction className="w-full">
          <Button className="relative z-10 w-full">Add to cart</Button>
        </CardAction>
      </CardFooter>
    </Card>
  );
};

export { ProductCard };
