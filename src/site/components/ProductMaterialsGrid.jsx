import ModalCardGrid from "./ModalCardGrid";

function ProductMaterialsGrid({ items }) {
  const normalizedItems = items.map((item) => ({
    image: item.image,
    title: item.title,
    subtitle: "",
    description: item.details,
  }));

  return (
    <ModalCardGrid
      items={normalizedItems}
      previewLines={6}
      imageHeight="240px"
      columnsClassName="col-lg-4 col-md-6 col-sm-12 m-b30"
    />
  );
}

export default ProductMaterialsGrid;
