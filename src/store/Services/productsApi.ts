import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../../api/request';
import { ProductResponse } from '../../types/models/product.model';

type ProductsQueryArgs = {
  limit?: number;
  skip?: number;
};

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Products'],
  refetchOnFocus: false,
  refetchOnReconnect: false,
  endpoints: builder => ({
    getProducts: builder.query<ProductResponse, ProductsQueryArgs | void>({
      query: args => ({
        url: '/products',
        params: {
          limit: args?.limit ?? 100,
          skip: args?.skip ?? 0,
        },
      }),
      providesTags: [{ type: 'Products', id: 'LIST' }],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
