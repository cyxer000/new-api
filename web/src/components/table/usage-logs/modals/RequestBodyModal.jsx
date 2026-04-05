/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

import React from 'react';
import { Modal, Button, Banner, Typography, Divider } from '@douyinfe/semi-ui';
import { IconCopy } from '@douyinfe/semi-icons';
import { copy, showError, showSuccess } from '../../../../helpers';

const { Text } = Typography;

const RequestBodyModal = ({
  showRequestBodyModal,
  setShowRequestBodyModal,
  requestBodyTarget,
  t,
}) => {
  const requestBody = requestBodyTarget?.requestBody ?? null;
  const truncated = requestBodyTarget?.truncated ?? false;
  const modelName = requestBodyTarget?.modelName || '';
  const requestId = requestBodyTarget?.requestId || '';

  const formatted =
    requestBody != null ? JSON.stringify(requestBody, null, 2) : '';

  const handleCopy = async () => {
    if (!formatted) return;
    if (await copy(formatted)) {
      showSuccess(t('请求 Body 已复制'));
      return;
    }
    showError(t('无法复制到剪贴板，请手动复制'));
  };

  return (
    <Modal
      title={t('请求 Body')}
      visible={showRequestBodyModal}
      onCancel={() => setShowRequestBodyModal(false)}
      footer={null}
      centered
      closable
      maskClosable
      width={720}
    >
      <div style={{ padding: '8px 20px 20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 10,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                fontSize: 12,
                color: 'var(--semi-color-text-2)',
              }}
            >
              {modelName ? (
                <Text type='tertiary' size='small'>
                  {modelName}
                </Text>
              ) : null}
              {requestId ? (
                <Text type='tertiary' size='small'>
                  {t('Request ID')}: {requestId}
                </Text>
              ) : null}
            </div>
          </div>
          <Button
            icon={<IconCopy />}
            theme='borderless'
            type='tertiary'
            size='small'
            onClick={handleCopy}
            disabled={!formatted}
          >
            {t('复制')}
          </Button>
        </div>

        {truncated && (
          <Banner
            type='warning'
            description={t('内容已截断，仅显示前 32KB')}
            style={{ marginBottom: 12, borderRadius: 6 }}
          />
        )}

        <Divider margin='12px' />

        <pre
          style={{
            margin: 0,
            maxHeight: '60vh',
            overflowY: 'auto',
            background: 'var(--semi-color-fill-0)',
            border: '1px solid var(--semi-color-border)',
            borderRadius: 8,
            padding: '12px 14px',
          }}
        >
          <code
            style={{
              fontFamily:
                'ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, monospace',
              fontSize: 12,
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              color: 'var(--semi-color-text-0)',
            }}
          >
            {formatted}
          </code>
        </pre>
      </div>
    </Modal>
  );
};

export default RequestBodyModal;
