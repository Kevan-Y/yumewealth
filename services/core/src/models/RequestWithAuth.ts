export interface RequestWithAuth<
  TParam = never,
  TBody = never,
  TQuery = never,
> {
  param: TParam extends never ? never : TParam;
  body: TBody extends never ? never : TBody;
  query: TQuery extends never ? never : TQuery;
  userId: string;
}
