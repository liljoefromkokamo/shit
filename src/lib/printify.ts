import axios from 'axios'

const PRINTIFY_API_URL = 'https://api.printify.com/v1'
const API_KEY = process.env.PRINTIFY_API_KEY || 'YOUR_API_KEY_HERE'
const SHOP_ID = process.env.PRINTIFY_SHOP_ID || 'YOUR_SHOP_ID_HERE'

export async function createCustomMerchOrder(
  designBase64: string,
  blueprintId: string
) {
  try {
    const uploadRes = await axios.post(
      `${PRINTIFY_API_URL}/uploads.json`,
      {
        file_name: 'soul-chart.png',
        contents: designBase64,
      },
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    )

    const imageId = uploadRes.data.id

    const productRes = await axios.post(
      `${PRINTIFY_API_URL}/shops/${SHOP_ID}/products.json`,
      {
        title: 'Josēphus Custom Soul Wear',
        blueprint_id: blueprintId,
        print_provider_id: 1,
        variants: [{ id: 1739, price: 3500, is_enabled: true }],
        print_areas: [{ blueprint_id: blueprintId, image_id: imageId }],
      },
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    )

    return { success: true, productUrl: productRes.data.id }
  } catch (error) {
    console.error('Cosmic Sync Failed:', error)
    return { success: false }
  }
}