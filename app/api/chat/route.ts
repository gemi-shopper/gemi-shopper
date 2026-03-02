import { NextResponse } from "next/server";
import { VertexAI, Tool, FunctionDeclaration } from "@google-cloud/vertexai";
import { mockProducts } from "@/lib/mockData";

// Initialize Vertex AI with configuration
// Note: In production, store credentials and project details in environment variables
const project = process.env.GOOGLE_CLOUD_PROJECT || "your-project-id";
const location = process.env.GOOGLE_CLOUD_LOCATION || "us-central1";

// We specify that we want to use the gemini 3.1 pro model
const modelName = "gemini-2.5-flash";

let vertexAI: VertexAI | null = null;
try {
  vertexAI = new VertexAI({ project: project, location: location });
} catch (error) {
  console.warn(
    "Failed to initialize Vertex AI. Please check GOOGLE_APPLICATION_CREDENTIALS or project settings.",
  );
  // We'll let it proceed so we can gracefully handle the error inside POST
}

// Tool 1: search_products
const searchProductsFunction: FunctionDeclaration = {
  name: "search_products",
  description:
    "사용자가 상품(옷)을 찾고 싶어할 때, 쿼리, 카테고리, 혹은 색상 기반으로 상품 목록을 검색합니다.",
  parameters: {
    type: "OBJECT",
    properties: {
      query: {
        type: "STRING",
        description:
          "사용자가 검색하고자 하는 상품의 이름이나 일반적인 키워드 (예: '바캉스', '셔츠'). 명확하지 않으면 생략할 수 있습니다.",
      },
      category: {
        type: "STRING",
        description:
          "검색하고자 하는 상품의 카테고리. '상의', '하의', '아우터', '원피스' 중 하나여야 합니다.",
      },
      color: {
        type: "STRING",
        description:
          "검색하고자 하는 상품의 색상 (예: '화이트', '블루', '블랙').",
      },
    },
  },
};

// Tool 2: add_to_cart
const addToCartFunction: FunctionDeclaration = {
  name: "add_to_cart",
  description:
    "사용자가 특정 상품을 카트에 담아달라고 명시적으로 요청했을 때 사용합니다. 반드시 화면에 있는 상품의 id를 알아야 합니다.",
  parameters: {
    type: "OBJECT",
    properties: {
      productId: {
        type: "STRING",
        description: "카트에 담을 상품의 고유 ID (예: 'p1', 'p2').",
      },
    },
    required: ["productId"],
  },
};

// Tool 3: get_cart_status
const getCartStatusFunction: FunctionDeclaration = {
  name: "get_cart_status",
  description:
    "사용자가 현재 장바구니에 무엇이 담겨 있는지 확인할 때 사용합니다.",
  parameters: {
    type: "OBJECT",
    properties: {}, // No parameters needed
  },
};

const tools: Tool[] = [
  {
    functionDeclarations: [
      searchProductsFunction,
      addToCartFunction,
      getCartStatusFunction,
    ],
  },
];

export async function POST(req: Request) {
  if (!vertexAI) {
    return NextResponse.json(
      {
        action: "TEXT",
        payload: null,
        aiResponse:
          "죄송해요, AI 서비스가 설정되지 않았어요. 관리자에게 문의해 주세요.",
      },
      { status: 200 },
    );
  }

  try {
    const body = await req.json();
    const { message, history } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    const generativeModel = vertexAI.getGenerativeModel({
      model: modelName,
      tools: tools,
      systemInstruction: {
        role: "system",
        parts: [
          {
            text: "너는 친절하고 전문적인 퍼스널 쇼퍼 제미(Gemi)야. 사용자의 패션 관련 요청이나 질문에 대답해줘. 사용자가 상품을 찾거나, 장바구니에 추가하거나, 장바구니 상태를 물어볼 경우 반드시 제공된 도구(Tools)를 사용해야 해. 결과가 나오면 친절하게 요약해서 말해줘.",
          },
        ],
      },
    });

    // Formatting history into the required format for Vertex AI chat session
    const formattedHistory = (history || []).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const chat = generativeModel.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessage(message);
    const response = result.response;

    // Check if the model decided to call a function
    if (response.functionCalls && response.functionCalls.length > 0) {
      const call = response.functionCalls[0];
      const functionName = call.name;
      const args = call.args as Record<string, any>;

      console.log(`Model requested to call: ${functionName} with args:`, args);

      // --- HANDLE: search_products ---
      if (functionName === "search_products") {
        let filteredProducts = [...mockProducts];

        // Filter by Query (Name)
        if (args.query) {
          const lowercaseQuery = args.query.toLowerCase();
          filteredProducts = filteredProducts.filter(
            (p) =>
              p.name.toLowerCase().includes(lowercaseQuery) ||
              p.category.toLowerCase().includes(lowercaseQuery),
          );
        }

        // Filter by Category
        if (args.category) {
          filteredProducts = filteredProducts.filter(
            (p) => p.category === args.category,
          );
        }

        // Filter by Color
        if (args.color) {
          filteredProducts = filteredProducts.filter(
            (p) => p.color === args.color,
          );
        }

        return NextResponse.json({
          action: "SEARCH",
          payload: filteredProducts,
          aiResponse: `다음과 같은 상품들을 찾아봤어요! 마음에 드시는 것을 구경해 보세요.`,
        });
      }

      // --- HANDLE: add_to_cart ---
      if (functionName === "add_to_cart") {
        const product = mockProducts.find((p) => p.id === args.productId);

        if (product) {
          return NextResponse.json({
            action: "ADD_TO_CART",
            payload: product,
            aiResponse: `${product.name} 상품을 장바구니에 쏙 담아드렸어요.`,
          });
        } else {
          return NextResponse.json({
            action: "ERROR",
            payload: null,
            aiResponse: `앗, 원하시는 상품을 찾지 못했어요. 상품 ID를 다시 확인해 주세요.`,
          });
        }
      }

      // --- HANDLE: get_cart_status ---
      if (functionName === "get_cart_status") {
        // The actual cart data is handled client-side in Zustand.
        // We tell the client that it needs to just display the cart status context.
        return NextResponse.json({
          action: "GET_CART",
          payload: null,
          aiResponse: `현재 장바구니 리스트를 보여드릴게요.`,
        });
      }
    }

    // If no function call, it's a standard text response
    let aiText = "";
    if (
      response.candidates &&
      response.candidates.length > 0 &&
      response.candidates[0].content.parts.length > 0
    ) {
      aiText = response.candidates[0].content.parts[0].text || "";
    }

    return NextResponse.json({
      action: "TEXT",
      payload: null,
      aiResponse: aiText,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
