import * as aws from '@pulumi/aws';
import * as pulumi from '@pulumi/pulumi';

export type RouteDefinition = {
  key: string;
  nameSuffix: string;
};

export const createRoutes = (
  name: string,
  integration: aws.apigatewayv2.Integration,
  apiId: pulumi.Output<string>,
  routes: RouteDefinition[],
  opts?: pulumi.CustomResourceOptions,
  authorizerId?: pulumi.Output<string>,
): void => {
  for (const { key, nameSuffix } of routes) {
    new aws.apigatewayv2.Route(
      `${name}_${nameSuffix}`,
      {
        apiId,
        ...(authorizerId
          ? { authorizationType: 'JWT', authorizerId }
          : { authorizationType: 'NONE' }),
        routeKey: key,
        target: pulumi.interpolate`integrations/${integration.id}`,
      },
      opts,
    );
  }
};
